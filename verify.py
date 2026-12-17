"""Reproduce the first holdout and compute supplementary checks.
Run beside dataset.csv with Python 3.11, numpy 2.2.6, pandas 2.2.3 and
scikit-learn 1.7.2. Source and checksum in data/README.md in Assignment-1.
"""
import hashlib
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn import __version__
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, roc_auc_score, f1_score
from sklearn.model_selection import StratifiedGroupKFold, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.base import clone
from sklearn.compose import ColumnTransformer
assert __version__=='1.7.2'
assert hashlib.sha256(Path('dataset.csv').read_bytes()).hexdigest()=='83853a3ddf39a77e4bda0c8c907c5a7f521f16ed844299de75d215c22d5bd379'
df=pd.read_csv('dataset.csv')
X=df.drop(columns=['index','Result'])
y=df.Result.map({-1:1,1:0})
g=pd.util.hash_pandas_object(X,index=False).astype(str)
assert g.nunique()==len(X.drop_duplicates())
count=y.groupby(g).agg(['sum','size','nunique'])
print(len(df),df.isna().sum().sum(),X.nunique().value_counts(),len(count),count['size'].describe(),(count['size']==1).sum())
mixed=count[count['nunique']==2]
print('Mixed groups, rows, unavoidable errors',len(mixed),mixed['size'].sum(),np.minimum(mixed['sum'],mixed['size']-mixed['sum']).sum())
models=[
make_pipeline(ColumnTransformer([('numeric',make_pipeline(SimpleImputer(strategy='median'), StandardScaler()),list(X))]),LogisticRegression(class_weight='balanced',max_iter=2000,random_state=42)),
make_pipeline(ColumnTransformer([('numeric',SimpleImputer(strategy='median'),list(X))]),RandomForestClassifier(n_estimators=400,min_samples_leaf=2,class_weight='balanced_subsample',n_jobs=2,random_state=42))]
splits=list(StratifiedGroupKFold(n_splits=5,shuffle=True,random_state=42).split(X,y,g))
assert np.array_equal(np.sort(np.concatenate([te for tr,te in splits])),np.arange(len(df)))
splits.append(train_test_split(np.arange(len(X)),test_size=len(splits[0][1]),stratify=y,random_state=42))
O=np.zeros((2,len(X)))
for k,(tr,te) in enumerate(splits):
    seen=g.iloc[te].isin(g.iloc[tr]).to_numpy()
    if k<5: assert not seen.any()
    a=y.iloc[te].values
    print('Partition',k+1,len(te),a.sum(),g.iloc[te].nunique(),seen.sum(),'seen')
    for j,model in enumerate(models):
        m=clone(model).fit(X.iloc[tr],y.iloc[tr])
        p=m.predict_proba(X.iloc[te])[:,1]
        b=(p>0.5).astype(int)
        if k<5: O[j,te]=p
        print(j,'acc, f1, auc',round((a==b).mean(),6),round(f1_score(a,b),6),round(roc_auc_score(a,p),6),confusion_matrix(a,b).ravel())
        if k==0:
            assert list(confusion_matrix(a,b).ravel())==[[1101,102,70,923],[1143,60,63,930]][j]
            for t in [.2,.35,.5,.65,.8]:
                print(t,*confusion_matrix(a,p>t).ravel())
            bad=g.iloc[te].isin(mixed.index).to_numpy()
            print('mixed',bad.sum(),sum((a!=b)&bad),'profiles with errors',g.iloc[te][a!=b].nunique())
            print('profile acc',pd.Series(a==b,index=g.iloc[te]).groupby(level=0).mean().mean())
            if j==1:
                for label in (0,1):
                    print('LR only correct, RF only correct',sum((a==label)&(prev==a)&(b!=a)),sum((a==label)&(prev!=a)&(b==a)))
            prev=b
        if k==5:
            print('by overlap',[(v.sum(),(a[v]==b[v]).mean()) for v in (seen,~seen)])
for p in O:
    print('pooled',np.mean((p>.5)==y),confusion_matrix(y,p>.5).ravel(),f1_score(y,p>.5))

# Exploratory ablation: selection uses the notebook's primary test ranking.
# Keep the original 30-feature group boundaries to preserve the same cases.
tr,te=splits[0]
cols=['SSLfinal_State','URL_of_Anchor']
for drop in [cols[:1],cols[1:],cols]:
    reduced=X.drop(columns=drop)
    rf=clone(models[1].steps[-1][1]).fit(reduced.iloc[tr],y.iloc[tr])
    scores=rf.predict_proba(reduced.iloc[te])[:,1]
    print('without',drop,confusion_matrix(y.iloc[te],scores>.5).ravel(),
          np.mean((scores>.5)==y.iloc[te]),roc_auc_score(y.iloc[te],scores))
print('largest mixed profile',mixed.sort_values('size').tail(1))
