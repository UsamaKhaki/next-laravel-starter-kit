<?php

namespace App\Contracts;

use App\Models\User;

interface UserRepositoryInterface
{
    /**
     * Find a user by ID.
     */
    public function findById(string $id): ?User;

    /**
     * Get a paginated list of users with optional search.
     *
     * @return array<string, mixed>
     */
    public function paginate(int $page, int $limit, ?string $search = null): array;

    /**
     * Update a user.
     *
     * @param  array<string, mixed>  $data
     */
    public function update(User $user, array $data): User;

    /**
     * Delete a user.
     */
    public function delete(User $user): void;
}
