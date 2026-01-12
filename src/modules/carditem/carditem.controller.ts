import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, ParseIntPipe } from '@nestjs/common';
import { CarditemService } from './carditem.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Cart')
@Controller('cart')
export class CarditemController {
    constructor(private readonly carditemService: CarditemService) { }

    @Post()
    @ApiOperation({ summary: 'Add item to cart' })
    @ApiResponse({ status: 201, description: 'Item added to cart successfully.' })
    addToCart(@Body() addToCartDto: AddToCartDto) {
        return this.carditemService.addToCart(addToCartDto);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get all cart items for a user' })
    @ApiResponse({ status: 200, description: 'Returns user cart items.' })
    getCartItems(@Param('userId', ParseIntPipe) userId: number) {
        return this.carditemService.getCartItems(userId);
    }

    @Get('user/:userId/total')
    @ApiOperation({ summary: 'Get cart total for a user' })
    @ApiResponse({ status: 200, description: 'Returns cart total and item count.' })
    getCartTotal(@Param('userId', ParseIntPipe) userId: number) {
        return this.carditemService.getCartTotal(userId);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update cart item quantity' })
    @ApiResponse({ status: 200, description: 'Cart item updated successfully.' })
    updateQuantity(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateCartItemDto: UpdateCartItemDto,
    ) {
        return this.carditemService.updateQuantity(id, updateCartItemDto.quantity);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Remove item from cart' })
    @ApiResponse({ status: 200, description: 'Item removed from cart.' })
    removeFromCart(@Param('id', ParseUUIDPipe) id: string) {
        return this.carditemService.removeFromCart(id);
    }

    @Delete('user/:userId/clear')
    @ApiOperation({ summary: 'Clear all items from user cart' })
    @ApiResponse({ status: 200, description: 'Cart cleared successfully.' })
    clearCart(@Param('userId', ParseIntPipe) userId: number) {
        return this.carditemService.clearCart(userId);
    }
}
