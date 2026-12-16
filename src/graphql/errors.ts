import { GraphQLError } from 'graphql';
import type { ExecutionResult } from 'graphql';
import { AppError } from '../pkgs/error/error';

const statusToCode = (status: number): string => {
    switch (status) {
        case 400: return 'BAD_USER_INPUT';
        case 401: return 'UNAUTHENTICATED';
        case 403: return 'FORBIDDEN';
        case 404: return 'NOT_FOUND';
        case 409: return 'CONFLICT';
        default: return 'INTERNAL_SERVER_ERROR';
    }
};

const formatError = (error: GraphQLError): GraphQLError => {
    const original = error.originalError;

    if (original instanceof AppError) {
        return new GraphQLError(original.message, {
            nodes: error.nodes,
            source: error.source,
            positions: error.positions,
            path: error.path,
            extensions: { code: statusToCode(original.statusCode) },
        });
    }

    if (original && !(original instanceof GraphQLError)) {
        console.log(original);
        return new GraphQLError('Something went wrong', {
            nodes: error.nodes,
            source: error.source,
            positions: error.positions,
            path: error.path,
            extensions: { code: 'INTERNAL_SERVER_ERROR' },
        });
    }

    return error;
};

export const formatResult = (result: unknown): ExecutionResult | void => {
    if (!result || typeof result !== 'object' || Symbol.asyncIterator in result) return;

    const execResult = result as ExecutionResult;
    if (!execResult.errors?.length) return;

    return { ...execResult, errors: execResult.errors.map(formatError) };
};