"""Educational RGB PNG least-significant-bit demo. Python 3, standard library only.

Run `python3 stego_demo.py` to regenerate and verify the supplied images.
Run `python3 stego_demo.py image.png` to extract the message from this demo's PNG.
This is not Camouflage, encryption, or a password-protected format.
The decoder intentionally accepts only this generator's RGB8/filter-0 PNG format.
"""
from pathlib import Path
import struct
import sys
import zlib

MESSAGE = b'Guess what, there is some secret hiding in the picture!'
MAGIC = b'LAB6'
WIDTH, HEIGHT = 400, 300


def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))


def png(pixels):
    rows = b''.join(b'\0' + pixels[y * WIDTH * 3:(y + 1) * WIDTH * 3] for y in range(HEIGHT))
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', WIDTH, HEIGHT, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(rows)) + chunk(b'IEND', b''))


def extract(path):
    data = Path(path).read_bytes()
    if len(data) > 5_000_000 or not data.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError('Expected a small demo PNG')
    offset, compressed, dimensions = 8, bytearray(), None
    while offset < len(data):
        size = struct.unpack('>I', data[offset:offset + 4])[0]
        kind, body = data[offset + 4:offset + 8], data[offset + 8:offset + 8 + size]
        crc = struct.unpack('>I', data[offset + 8 + size:offset + 12 + size])[0]
        if zlib.crc32(kind + body) != crc:
            raise ValueError('PNG checksum mismatch')
        if kind == b'IHDR':
            dimensions = struct.unpack('>IIBBBBB', body)
        if kind == b'IDAT':
            compressed.extend(body)
        offset += size + 12
        if kind == b'IEND':
            break
    if dimensions != (WIDTH, HEIGHT, 8, 2, 0, 0, 0):
        raise ValueError('Only the demo 400 x 300 RGB8 PNG is supported')
    expected = HEIGHT * (WIDTH * 3 + 1)
    decoder = zlib.decompressobj()
    rows = decoder.decompress(compressed, expected + 1)
    if len(rows) != expected or not decoder.eof:
        raise ValueError('Invalid image data length')
    pixels = bytearray()
    for y in range(HEIGHT):
        start = y * (WIDTH * 3 + 1)
        if rows[start] != 0:
            raise ValueError('Only this generator\'s unfiltered PNG is supported')
        pixels.extend(rows[start + 1:start + 1 + WIDTH * 3])
    def read_bytes(start, count):
        out = bytearray()
        for i in range(start, start + count * 8, 8):
            value = 0
            for bit in pixels[i:i + 8]:
                value = (value << 1) | (bit & 1)
            out.append(value)
        return bytes(out)
    header = read_bytes(0, 8)
    if header[:4] != MAGIC:
        raise ValueError('No Lab 6 demo payload found')
    size = struct.unpack('>I', header[4:])[0]
    if size > (len(pixels) // 8) - 8:
        raise ValueError('Invalid payload size')
    return read_bytes(64, size)


def generate():
    folder = Path(__file__).resolve().parent
    pixels = bytearray()
    for y in range(HEIGHT):
        for x in range(WIDTH):
            # Original geometric landscape: sky, sun, mountains, lake.
            if (x - 300) ** 2 + (y - 65) ** 2 < 27 ** 2:
                color = (250, 200, 115)
            elif y > 207:
                color = (28 + y % 18, 105 + x % 24, 125 + y % 30)
            elif y > 170 - abs(x - 230) * 0.45:
                color = (32, 91, 95)
            elif y > 130 - abs(x - 100) * 0.65:
                color = (62, 116, 125)
            else:
                color = (145 + y // 5, 190 + y // 9, 210 + y // 14)
            pixels.extend(color)
    (folder / 'cover.png').write_bytes(png(pixels))
    original = pixels[:]
    payload = MAGIC + struct.pack('>I', len(MESSAGE)) + MESSAGE
    for i in range(len(payload) * 8):
        bit = (payload[i // 8] >> (7 - i % 8)) & 1
        pixels[i] = (pixels[i] & 254) | bit
    target = folder / 'hidden-message.png'
    target.write_bytes(png(pixels))
    (folder / 'message.txt').write_bytes(MESSAGE)
    assert extract(target) == MESSAGE
    assert max(abs(a - b) for a, b in zip(original, pixels)) <= 1
    try:
        extract(folder / 'cover.png')
    except ValueError:
        pass
    else:
        raise AssertionError('Cover incorrectly accepted as encoded image')
    print('PASS: exact message recovery; clean cover rejected; channel changes <= 1.')
    print(f'Payload: {len(MESSAGE)} bytes; image: {WIDTH} x {HEIGHT}; no encryption or password.')


if __name__ == '__main__':
    if len(sys.argv) == 2:
        print(extract(sys.argv[1]).decode('utf-8'))
    else:
        generate()
