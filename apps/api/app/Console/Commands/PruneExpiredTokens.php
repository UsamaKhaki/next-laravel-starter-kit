<?php

namespace App\Console\Commands;

use App\Contracts\RefreshTokenRepositoryInterface;
use Illuminate\Console\Command;

class PruneExpiredTokens extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'tokens:prune';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Remove expired and revoked refresh tokens from the database';

    /**
     * Execute the console command.
     */
    public function handle(RefreshTokenRepositoryInterface $repository): int
    {
        $deleted = $repository->pruneExpired();

        $this->info("Pruned {$deleted} expired/revoked refresh tokens.");

        return self::SUCCESS;
    }
}
