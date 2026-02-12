<?php

use App\Http\Middleware\JwtAuthenticate;
use App\Http\Middleware\RequestLogging;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        apiPrefix: 'api',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'jwt.auth' => JwtAuthenticate::class,
        ]);

        $middleware->api(append: [
            RequestLogging::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Return JSON for all API requests
        $exceptions->shouldRenderJsonWhen(function (Request $request) {
            return $request->is('api/*') || $request->expectsJson();
        });

        // Customize 404 responses
        $exceptions->render(function (NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'message' => 'Resource not found.',
                    'statusCode' => 404,
                    'error' => 'Not Found',
                ], 404);
            }
        });

        // Customize all HTTP exceptions for API
        $exceptions->render(function (HttpException $e, Request $request) {
            if ($request->is('api/*')) {
                $statusCode = $e->getStatusCode();

                return response()->json([
                    'message' => $e->getMessage() ?: 'An error occurred.',
                    'statusCode' => $statusCode,
                    'error' => match ($statusCode) {
                        400 => 'Bad Request',
                        401 => 'Unauthorized',
                        403 => 'Forbidden',
                        404 => 'Not Found',
                        405 => 'Method Not Allowed',
                        422 => 'Unprocessable Entity',
                        429 => 'Too Many Requests',
                        500 => 'Internal Server Error',
                        default => 'Error',
                    },
                ], $statusCode);
            }
        });

        // Customize validation exceptions for API
        $exceptions->render(function (\Illuminate\Validation\ValidationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'message' => $e->getMessage(),
                    'statusCode' => 422,
                    'errors' => $e->errors(),
                ], 422);
            }
        });
    })->create();
