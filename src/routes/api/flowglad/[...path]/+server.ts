// src/routes/api/flowglad/[...path]/+server.js
import { requestHandler } from '@flowglad/server'
import { flowglad } from '$lib/server/clients/flowglad'
import { auth } from '$lib/server/clients/auth'
import { error } from '@sveltejs/kit'

const flowgladHandler = requestHandler({
  flowglad,
  getCustomerExternalId: async (req) => {
    // Use the plugin's getExternalId method
    // @ts-ignore
    const { externalId } = await auth.api.getExternalId({
      headers: req.headers
    })
    
    if (!externalId) {
      throw new Error('User not authenticated')
    }
    
    return externalId
  },
})

// Handle all HTTP methods
export async function GET({ request, params }) {
  return handleFlowgladRequest(request, params)
}

export async function POST({ request, params }) {
  return handleFlowgladRequest(request, params)
}

export async function PUT({ request, params }) {
  return handleFlowgladRequest(request, params)
}

export async function DELETE({ request, params }) {
  return handleFlowgladRequest(request, params)
}

export async function PATCH({ request, params }) {
  return handleFlowgladRequest(request, params)
}

async function handleFlowgladRequest(request, params) {
  try {
    // Extract path segments from SvelteKit params
    const path = params.path ? params.path.split('/').filter(segment => segment !== '') : []
    const url = new URL(request.url)
    
    // Call the Flowglad request handler
    const result = await flowgladHandler(
      {
        path,
        method: request.method,
        query: request.method === 'GET' 
          ? Object.fromEntries(url.searchParams)
          : undefined,
        body: request.method !== 'GET' 
          ? await request.json().catch(() => ({}))
          : undefined,
      },
      request // Pass the original request for auth context
    )

    // Return the response in SvelteKit format
    return new Response(
      JSON.stringify({
        error: result.error,
        data: result.data,
      }),
      {
        status: result.status,
        headers: {
          'Content-Type': 'application/json',
          // Add CORS headers if needed
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      }
    )
  } catch (err) {
    console.error('Flowglad API Error:', err)
    
    // Handle authentication errors specifically
    if (err.message.includes('not authenticated')) {
      return new Response(
        JSON.stringify({
          error: 'Authentication required',
          data: null,
        }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }
    
    // Handle other errors
    return new Response(
      JSON.stringify({
        error: 'Internal server error',
        data: null,
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  }
}

// Handle OPTIONS for CORS preflight
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}
