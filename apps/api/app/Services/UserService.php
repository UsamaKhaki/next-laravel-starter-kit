<?php

namespace App\Services;

use App\Contracts\UserRepositoryInterface;
use App\Contracts\UserServiceInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class UserService implements UserServiceInterface
{
    public function __construct(
        private readonly UserRepositoryInterface $userRepository,
    ) {}

    /**
     * {@inheritDoc}
     */
    public function me(string $userId): array
    {
        $user = $this->userRepository->findById($userId);

        if (!$user) {
            throw new NotFoundHttpException('User not found.');
        }

        return $this->formatUser($user);
    }

    /**
     * {@inheritDoc}
     */
    public function list(int $page, int $limit, ?string $search = null): array
    {
        $result = $this->userRepository->paginate($page, $limit, $search);

        $result['data'] = array_map(
            fn ($user) => $this->formatUser($user),
            is_array($result['data']) ? $result['data'] : $result['data']->all(),
        );

        return $result;
    }

    /**
     * {@inheritDoc}
     */
    public function findById(string $id): array
    {
        $user = $this->userRepository->findById($id);

        if (!$user) {
            throw new NotFoundHttpException('User not found.');
        }

        return $this->formatUser($user);
    }

    /**
     * {@inheritDoc}
     */
    public function update(string $id, array $data): array
    {
        $user = $this->userRepository->findById($id);

        if (!$user) {
            throw new NotFoundHttpException('User not found.');
        }

        $user = $this->userRepository->update($user, $data);

        return $this->formatUser($user);
    }

    /**
     * {@inheritDoc}
     */
    public function delete(string $id): void
    {
        $user = $this->userRepository->findById($id);

        if (!$user) {
            throw new NotFoundHttpException('User not found.');
        }

        $this->userRepository->delete($user);
    }

    /**
     * Format a user model for API response.
     *
     * @param  \App\Models\User  $user
     * @return array<string, mixed>
     */
    private function formatUser($user): array
    {
        return [
            'id' => $user->id,
            'email' => $user->email,
            'name' => $user->name,
            'role' => $user->role->value,
            'createdAt' => $user->created_at->toISOString(),
            'updatedAt' => $user->updated_at->toISOString(),
        ];
    }
}
