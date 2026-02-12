<?php

namespace App\Contracts;

interface UserServiceInterface
{
    /**
     * Get the authenticated user's profile.
     *
     * @return array<string, mixed>
     */
    public function me(string $userId): array;

    /**
     * Get a paginated list of users.
     *
     * @return array<string, mixed>
     */
    public function list(int $page, int $limit, ?string $search = null): array;

    /**
     * Find a user by ID.
     *
     * @return array<string, mixed>
     */
    public function findById(string $id): array;

    /**
     * Update a user by ID.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function update(string $id, array $data): array;

    /**
     * Delete a user by ID.
     */
    public function delete(string $id): void;
}
