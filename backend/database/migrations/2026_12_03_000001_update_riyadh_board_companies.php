<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $profiles = [
            'abdelrahman-al-kuhaymi' => [
                'name_en' => 'Abdelrahman Al Kuhaymi',
                'company_name_en' => 'Healing Village',
                'company_url' => 'https://healingvillageksa.com/',
            ],
            'mazin-alrukayani' => [
                'company_name_en' => 'Labayh',
                'company_name_ar' => 'لبيه',
                'company_url' => 'https://labayh.net/',
            ],
            'abdulaziz-alothaim' => [
                'company_name_en' => 'Kafaa Invest',
                'company_name_ar' => 'كفاءة للاستثمار',
                'company_role_en' => 'Chairman',
                'company_role_ar' => 'رئيس مجلس الإدارة',
                'company_url' => 'https://kafaa-invest.com/',
            ],
        ];

        DB::transaction(function () use ($profiles) {
            foreach ($profiles as $slug => $fields) {
                DB::table('eoa_board_members')
                    ->whereIn('program_id', DB::table('programs')->select('id')->where('slug', 'eo-riyadh-accelerator'))
                    ->where('board_term', '2026/27')
                    ->where('slug', $slug)
                    ->update($fields + ['version' => DB::raw('version + 1'), 'updated_at' => now()]);
            }
        });
    }

    public function down(): void
    {
        // Preserve editorial updates when rolling back application code.
    }
};
