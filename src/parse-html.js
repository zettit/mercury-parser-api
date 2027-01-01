import Parser from '@postlight/parser';

import {
  corsSuccessResponse,
  corsErrorResponse,
  runWarm,
} from './utils/index.ts';

const parseHtml = async ({ body }) => {
  const { url, html } = JSON.parse(body);

  const result = await Parser.parse(url, { html });

  return result
    ? corsSuccessResponse(result)
    : corsErrorResponse({ message: 'There was an error parsing that URL.' });
};

export const handler = runWarm(parseHtml);
