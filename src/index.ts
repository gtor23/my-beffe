import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';

// Create an instance of ApolloServer
const server = new ApolloServer({ 
  typeDefs, 
  resolvers,
  formatError: (formattedError, error) => {
    // Log detailed error information for internal debugging
    // We log the original error object which may contain additional details from the downstream service
    console.error('[GraphQL Error Detail]:', {
      message: formattedError.message,
      path: formattedError.path,
      code: formattedError.extensions?.code,
      originalError: error,
    });

    // User facing masking for downstream service errors
    if (formattedError.extensions?.code === 'INTERNAL_SERVER_ERROR') {
      return {
        message: 'A downstream service error occurred. Our team has been notified.',
        extensions: {
          code: 'SERVICE_UNAVAILABLE',
        }
      }
    }
    return formattedError;
  }
});

// Start the server
async function start() {
  if (!process.env.MOCKACHINO_API_BASE) {
    console.error('Error: MOCKACHINO_API_BASE environment variable is not set.');
    process.exit(1);
  }

  const { url } = await startStandaloneServer(server, {
    listen: { port: process.env.PORT ? Number(process.env.PORT) : 4000 },
  });
  console.log(`🚀 Server ready at ${url}`);
}
start();