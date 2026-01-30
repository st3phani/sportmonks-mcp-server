import test from 'node:test';
import assert from 'node:assert/strict';

import { buildWidgetConfig } from '../src/widgets/config.js';

test('buildWidgetConfig requires type and id', () => {
  assert.throws(() => buildWidgetConfig({ widgetType: '', widgetId: '' } as any));
});

test('buildWidgetConfig maps fields', () => {
  const cfg = buildWidgetConfig({
    widgetType: 'league',
    widgetId: 'lg-1',
    language: 'en',
    theme: 'dark',
    domainLock: 'example.com',
    width: 600,
    height: 400,
    options: { compact: true }
  });
  assert.equal(cfg.widgetType, 'league');
  assert.equal(cfg.widgetId, 'lg-1');
  assert.equal(cfg.language, 'en');
  assert.equal(cfg.theme, 'dark');
  assert.equal(cfg.domainLock, 'example.com');
  assert.equal(cfg.width, 600);
  assert.equal(cfg.height, 400);
  assert.equal((cfg as any).compact, true);
});
