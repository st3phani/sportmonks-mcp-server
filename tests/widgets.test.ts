import test from 'node:test';
import assert from 'node:assert/strict';

import { buildWidgetSnippet } from '../src/widgets/snippet.js';

test('buildWidgetSnippet uses script URL and container ID', () => {
  const out = buildWidgetSnippet({
    widgetType: 'team',
    widgetId: 'team-123',
    scriptUrl: 'https://widgets.example.com/embed.js',
    containerId: 'sm-widget'
  });

  assert.ok(out.snippet.includes('https://widgets.example.com/embed.js'));
  assert.ok(out.snippet.includes('sm-widget'));
});
