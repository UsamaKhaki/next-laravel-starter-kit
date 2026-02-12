<?php

namespace App\Providers;

use App\Contracts\AuthRepositoryInterface;
use App\Contracts\AuthServiceInterface;
use App\Contracts\EmailProviderInterface;
use App\Contracts\EmailServiceInterface;
use App\Contracts\RefreshTokenRepositoryInterface;
use App\Contracts\UserRepositoryInterface;
use App\Contracts\UserServiceInterface;
use App\EmailProviders\SendGridProvider;
use App\Repositories\AuthRepository;
use App\Repositories\RefreshTokenRepository;
use App\Repositories\UserRepository;
use App\Services\AuthService;
use App\Services\EmailService;
use App\Services\UserService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * All of the container bindings that should be registered.
     *
     * @var array<string, string>
     */
    public array $bindings = [
        // Repositories
        AuthRepositoryInterface::class => AuthRepository::class,
        UserRepositoryInterface::class => UserRepository::class,
        RefreshTokenRepositoryInterface::class => RefreshTokenRepository::class,

        // Services
        AuthServiceInterface::class => AuthService::class,
        UserServiceInterface::class => UserService::class,
        EmailServiceInterface::class => EmailService::class,

        // Providers
        EmailProviderInterface::class => SendGridProvider::class,
    ];

    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
