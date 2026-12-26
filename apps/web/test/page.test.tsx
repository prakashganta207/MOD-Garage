import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import HomePage from '@/app/page';

it('renders the landing page before the API has answered', () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain('See the mod on your bike');
  expect(html).toContain('Checking API');
});
