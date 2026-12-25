import { FileSizePipe } from './file-size.pipe';

describe('FileSizePipe', () => {
  it('returns 0 bytes for zero or NaN', () => {
    const pipe = new FileSizePipe();
    expect(pipe.transform(0)).toBe('0 bytes');
    expect(pipe.transform(Number.NaN)).toBe('0 bytes');
  });

  it('formats bytes and larger units', () => {
    const pipe = new FileSizePipe();
    expect(pipe.transform(500)).toContain('bytes');
    expect(pipe.transform(1000)).toContain('bytes');
    expect(pipe.transform(1024)).toContain('KB');
    expect(pipe.transform(1024 ** 2)).toContain('MB');
    expect(pipe.transform(1024 ** 3)).toContain('GB');
  });

  it('handles boundaries between units', () => {
    const pipe = new FileSizePipe();
    expect(pipe.transform(1023)).toContain('bytes');
    expect(pipe.transform(1024)).toContain('KB');
    expect(pipe.transform(1025)).toContain('KB');
  });
});
