<?php

namespace App\Http\Controllers;

/**
 * @OA\Info(
 *     title="Next-Laravel Starter Kit API",
 *     version="1.0.0",
 *     description="RESTful API for the Next-Laravel Starter Kit",
 *     @OA\Contact(
 *         email="support@example.com",
 *         name="API Support"
 *     )
 * )
 *
 * @OA\Server(
 *     url="/api",
 *     description="API Server"
 * )
 *
 * @OA\SecurityScheme(
 *     securityScheme="bearerAuth",
 *     type="http",
 *     scheme="bearer",
 *     bearerFormat="JWT",
 *     description="Enter your JWT access token"
 * )
 *
 * @OA\Schema(
 *     schema="ValidationError",
 *     @OA\Property(property="message", type="string", example="The given data was invalid."),
 *     @OA\Property(property="statusCode", type="integer", example=422),
 *     @OA\Property(property="errors", type="object")
 * )
 *
 * @OA\Schema(
 *     schema="ErrorResponse",
 *     @OA\Property(property="message", type="string"),
 *     @OA\Property(property="statusCode", type="integer"),
 *     @OA\Property(property="error", type="string")
 * )
 */
abstract class Controller
{
    /**
     * Return a standardized success response.
     */
    protected function success(mixed $data = null, string $message = 'Success', int $statusCode = 200): \Illuminate\Http\JsonResponse
    {
        $response = [
            'message' => $message,
            'statusCode' => $statusCode,
        ];

        if ($data !== null) {
            $response['data'] = $data;
        }

        return response()->json($response, $statusCode);
    }

    /**
     * Return a standardized error response.
     */
    protected function error(string $message, int $statusCode = 400, string $error = 'Bad Request'): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'message' => $message,
            'statusCode' => $statusCode,
            'error' => $error,
        ], $statusCode);
    }
}
