import type { Express, Request } from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { typeDefs } from './typeDefs';
import { resolvers } from './resolvers';
import { buildContext } from './context';
import type { GraphQLContext } from './context';
import { formatResult } from './errors';

export const setupGraphql = (app: Express) => {
    const schema = makeExecutableSchema({ typeDefs, resolvers });

    const handler = createHandler<GraphQLContext>({
        schema,
        context: (req) => buildContext({ req: req.raw }),
        onOperation: (_req, _args, result) => formatResult(result),
    });


    app.all('/contactHub/api/graphql', handler);
};