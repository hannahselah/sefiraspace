import { colors } from '../colors';

describe('Design system colors', () => {
  it('exports all required top-level palette keys', () => {
    expect(colors).toHaveProperty('lavender');
    expect(colors).toHaveProperty('teal');
    expect(colors).toHaveProperty('gold');
    expect(colors).toHaveProperty('neutral');
    expect(colors).toHaveProperty('background');
    expect(colors).toHaveProperty('surface');
    expect(colors).toHaveProperty('text');
    expect(colors).toHaveProperty('error');
    expect(colors).toHaveProperty('success');
  });

  it('lavender scale has 50-500 values', () => {
    expect(colors.lavender).toHaveProperty('50');
    expect(colors.lavender).toHaveProperty('100');
    expect(colors.lavender).toHaveProperty('200');
    expect(colors.lavender).toHaveProperty('300');
    expect(colors.lavender).toHaveProperty('400');
    expect(colors.lavender).toHaveProperty('500');
  });

  it('teal scale has 50-500 values', () => {
    expect(colors.teal).toHaveProperty('50');
    expect(colors.teal).toHaveProperty('100');
    expect(colors.teal).toHaveProperty('200');
    expect(colors.teal).toHaveProperty('300');
    expect(colors.teal).toHaveProperty('400');
    expect(colors.teal).toHaveProperty('500');
  });

  it('gold scale has 50-500 values', () => {
    expect(colors.gold).toHaveProperty('50');
    expect(colors.gold).toHaveProperty('100');
    expect(colors.gold).toHaveProperty('200');
    expect(colors.gold).toHaveProperty('300');
    expect(colors.gold).toHaveProperty('400');
    expect(colors.gold).toHaveProperty('500');
  });

  it('neutral scale has 50-900 values', () => {
    expect(colors.neutral).toHaveProperty('50');
    expect(colors.neutral).toHaveProperty('100');
    expect(colors.neutral).toHaveProperty('200');
    expect(colors.neutral).toHaveProperty('300');
    expect(colors.neutral).toHaveProperty('400');
    expect(colors.neutral).toHaveProperty('500');
    expect(colors.neutral).toHaveProperty('600');
    expect(colors.neutral).toHaveProperty('700');
    expect(colors.neutral).toHaveProperty('800');
    expect(colors.neutral).toHaveProperty('900');
  });

  it('semantic text colors exist', () => {
    expect(colors.text).toHaveProperty('primary');
    expect(colors.text).toHaveProperty('secondary');
    expect(colors.text).toHaveProperty('muted');
    expect(colors.text).toHaveProperty('inverse');
  });

  it('matches snapshot for regression detection', () => {
    expect(colors).toMatchSnapshot();
  });
});
