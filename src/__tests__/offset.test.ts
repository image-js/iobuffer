import { describe, expect, it } from 'vitest';

import { IOBuffer } from '../iobuffer.ts';

describe('test with offset', () => {
  it('should accept other IOBuffer with offset option', () => {
    const io1 = new IOBuffer(10);
    io1.writeBytes([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const io2 = new IOBuffer(io1, { offset: 4 });

    expect(io2).toHaveLength(6);
    expect(io2.readByte()).toBe(4);
    expect(io2.readByte()).toBe(5);
    expect(io2.readByte()).toBe(6);
    expect(io2.readByte()).toBe(7);
  });

  it('should keep the viewed bytes when growing a view-backed buffer', () => {
    const backing = new Uint8Array([9, 9, 9, 9, 1, 2, 3, 4]);
    const io = new IOBuffer(backing.subarray(4));

    io.seek(4);
    io.writeBytes([5, 6]);
    io.rewind();

    expect(io.readBytes(6)).toStrictEqual(new Uint8Array([1, 2, 3, 4, 5, 6]));
    expect(io.toArray()).toStrictEqual(new Uint8Array([1, 2, 3, 4, 5, 6]));
    expect(backing).toStrictEqual(new Uint8Array([9, 9, 9, 9, 1, 2, 3, 4]));
  });

  it('should keep the viewed bytes when growing a buffer opened with an offset', () => {
    const io = new IOBuffer(new Uint8Array([9, 9, 1, 2]).buffer, { offset: 2 });

    io.seek(2);
    io.writeByte(3);
    io.rewind();

    expect(io.readBytes(3)).toStrictEqual(new Uint8Array([1, 2, 3]));
  });

  it('should add offset for new data', () => {
    const io = new IOBuffer(128, { offset: 10 });

    expect(io.byteLength).toBe(118);
  });
});
