import { typography } from '../typography';
import { spacing } from '../spacing';

describe('Typography tokens', () => {
  it('exports families, sizes, lineHeights, and weights', () => {
    expect(typography).toHaveProperty('families');
    expect(typography).toHaveProperty('sizes');
    expect(typography).toHaveProperty('lineHeights');
    expect(typography).toHaveProperty('weights');
  });

  it('has all expected font size keys', () => {
    expect(typography.sizes).toHaveProperty('xs');
    expect(typography.sizes).toHaveProperty('sm');
    expect(typography.sizes).toHaveProperty('base');
    expect(typography.sizes).toHaveProperty('lg');
    expect(typography.sizes).toHaveProperty('xl');
    expect(typography.sizes).toHaveProperty('2xl');
    expect(typography.sizes).toHaveProperty('3xl');
    expect(typography.sizes).toHaveProperty('4xl');
  });
});

describe('Spacing tokens', () => {
  it('exports xs through 4xl', () => {
    expect(spacing).toHaveProperty('xs');
    expect(spacing).toHaveProperty('sm');
    expect(spacing).toHaveProperty('md');
    expect(spacing).toHaveProperty('lg');
    expect(spacing).toHaveProperty('xl');
    expect(spacing).toHaveProperty('2xl');
    expect(spacing).toHaveProperty('3xl');
    expect(spacing).toHaveProperty('4xl');
  });
});
