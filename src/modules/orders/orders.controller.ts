import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderLikeDto } from './dto/update-order-like.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OrderStatus, PaymentStatus } from './entities/order.entity';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new order' })
    @ApiResponse({ status: 201, description: 'The order has been successfully created.' })
    create(@Body() createOrderDto: CreateOrderDto) {
        return this.ordersService.create(createOrderDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all orders' })
    findAll() {
        return this.ordersService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get an order by ID' })
    findOne(@Param('id', ParseUUIDPipe) id: string) {
        return this.ordersService.findOne(id);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update order status' })
    updateStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body('status') status: OrderStatus,
    ) {
        return this.ordersService.updateStatus(id, status);
    }

    @Patch(':id/payment-status')
    @ApiOperation({ summary: 'Update payment status' })
    updatePaymentStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body('paymentStatus') paymentStatus: PaymentStatus,
    ) {
        return this.ordersService.updatePaymentStatus(id, paymentStatus);
    }

    @Patch(':id/like')
    @ApiOperation({ summary: 'Toggle like status for an order' })
    @ApiResponse({ status: 200, description: 'The order like status has been updated.' })
    toggleLike(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateOrderLikeDto: UpdateOrderLikeDto,
    ) {
        return this.ordersService.toggleLike(id, updateOrderLikeDto.isLiked);
    }

    @Get('liked/all')
    @ApiOperation({ summary: 'Get all liked orders' })
    @ApiResponse({ status: 200, description: 'Returns all liked orders.' })
    getLikedOrders() {
        return this.ordersService.getLikedOrders();
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an order' })
    remove(@Param('id', ParseUUIDPipe) id: string) {
        return this.ordersService.remove(id);
    }
}
