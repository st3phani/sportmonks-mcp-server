import test from 'node:test';
import assert from 'node:assert/strict';

import { buildWidgetFlow } from '../src/widgets/flow.js';

test('buildWidgetFlow returns config and snippet', () => {
  const out = buildWidgetFlow({
    widgetType: 'team',
    widgetId: 'team-1',
    scriptUrl: 'https://widgets.example.com/embed.js'
  });

  assert.equal(out.config.widgetType, 'team');
  assert.equal(out.config.widgetId, 'team-1');
  assert.ok(out.snippet.includes('widgets.example.com'));
});
