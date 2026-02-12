<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use PHPOpenSourceSaver\JWTAuth\Exceptions\JWTException;
use PHPOpenSourceSaver\JWTAuth\Exceptions\TokenExpiredException;
use PHPOpenSourceSaver\JWTAuth\Exceptions\TokenInvalidException;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;
use Symfony\Component\HttpFoundation\Response;

class JwtAuthenticate
{
    /**
     * Handle an incoming request.
     *
     * Validates the JWT access token from the Authorization header.
     * Sets the authenticated user on the request for downstream use.
     */
    public function handle(Request $request, Closure $next): Response
    {
        try {
            $user = JWTAuth::parseToken()->authenticate();

            if (! $user) {
                return response()->json([
                    'message' => 'User not found.',
                    'statusCode' => 401,
                    'error' => 'Unauthorized',
                ], 401);
            }
        } catch (TokenExpiredException $e) {
            return response()->json([
                'message' => 'Token has expired.',
                'statusCode' => 401,
                'error' => 'Unauthorized',
            ], 401);
        } catch (TokenInvalidException $e) {
            return response()->json([
                'message' => 'Token is invalid.',
                'statusCode' => 401,
                'error' => 'Unauthorized',
            ], 401);
        } catch (JWTException $e) {
            return response()->json([
                'message' => 'Token not provided.',
                'statusCode' => 401,
                'error' => 'Unauthorized',
            ], 401);
        }

        return $next($request);
    }
}
