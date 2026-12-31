type AsyncHandler = (event: any, context: AWSLambda.Context) => Promise<any>;

const runWarm = (lambdaFunc: AsyncHandler): AsyncHandler => async (
  event,
  context
) => {
  // Detect the keep-alive ping from CloudWatch and exit early. This keeps our
  // lambda function running hot.
  if (event.source === 'aws.events') {
    return 'pinged';
  }

  return lambdaFunc(event, context);
};

export default runWarm;
