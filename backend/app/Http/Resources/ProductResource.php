<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'price' => (float) $this->price,
            'stock' => $this->stock,
            'sku' => $this->sku,
            'category' => $this->whenLoaded('category', fn () => $this->category->name),
            'images' => $this->whenLoaded('images', fn () => $this->images->pluck('path')),
        ];
    }
}
