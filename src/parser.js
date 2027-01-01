import Parser from '@postlight/parser';

import {
  corsSuccessResponse,
  corsErrorResponse,
  runWarm,
} from './utils/index.ts';

const parser = async ({ queryStringParameters }) => {
  const { url } = queryStringParameters;

  const userAgent = process.env.PARSER_USER_AGENT;
  const result = await Parser.parse(url, {
    contentType: 'text',
    headers: userAgent ? { 'User-Agent': userAgent } : {},
  });

  return result
    ? corsSuccessResponse(result)
    : corsErrorResponse({ message: 'There was an error parsing that URL.' });
};

export const handler = runWarm(parser);
