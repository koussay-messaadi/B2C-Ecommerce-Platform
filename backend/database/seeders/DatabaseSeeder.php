<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@example.com'],
            ['name' => 'Store Admin', 'password' => Hash::make('password123'), 'role' => 'admin']
        );
        User::firstOrCreate(
            ['email' => 'customer@example.com'],
            ['name' => 'Demo Customer', 'password' => Hash::make('password123'), 'role' => 'customer']
        );

        $catalog = [
            'audio' => [
                ['Wireless Headphones', 189.000, 24, 'Over-ear ANC headphones with 40h battery.'],
                ['Bluetooth Speaker', 89.000, 35, 'Portable 360° sound, IP67 water resistant.'],
                ['USB-C Earbuds', 49.000, 60, 'Lightweight earbuds with charging case.'],
                ['Desktop Microphone', 119.000, 12, 'Cardioid condenser microphone for calls.'],
            ],
            'accessories' => [
                ['Laptop Stand', 39.000, 40, 'Aluminium adjustable stand.'],
                ['USB-C Hub 8-in-1', 59.000, 28, 'HDMI, USB-A, SD and power delivery.'],
                ['Mechanical Keyboard', 99.000, 18, 'Compact 75% layout, hot-swappable.'],
                ['Wireless Mouse', 35.000, 50, 'Ergonomic 2.4 GHz mouse.'],
            ],
            'networking' => [
                ['Wi-Fi 6 Router', 149.000, 15, 'Dual-band gigabit router.'],
                ['5G Mobile Hotspot', 199.000, 9, 'Portable 5G router with 4000 mAh battery.'],
                ['Ethernet Switch 8P', 45.000, 22, 'Unmanaged gigabit desktop switch.'],
                ['Fiber Media Converter', 75.000, 7, 'Single-mode SC fiber to RJ45.'),
            ],
        ];

        foreach ($catalog as $slug => $products) {
            $category = Category::firstOrCreate(
                ['slug' => $slug],
                ['name' => ucfirst($slug), 'description' => ucfirst($slug).' products']
            );
            foreach ($products as [$name, $price, $stock, $description]) {
                $product = Product::firstOrCreate(
                    ['slug' => \Illuminate\Support\Str::slug($name)],
                    [
                        'category_id' => $category->id,
                        'name' => $name,
                        'description' => $description,
                        'price' => $price,
                        'stock' => $stock,
                        'sku' => 'SKU-'.strtoupper(substr(md5($name), 0, 6)),
                        'is_active' => true,
                    ]
                );
                ProductImage::firstOrCreate([
                    'product_id' => $product->id,
                    'path' => '/images/placeholder.svg',
                    'position' => 0,
                ]);
            }
        }
    }
}
