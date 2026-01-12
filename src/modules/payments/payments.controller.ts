import { Controller, Get, Post, Body, Patch, Param, ParseUUIDPipe, ParseIntPipe } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentStatusDto } from './dto/update-payment-status.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new payment' })
    @ApiResponse({ status: 201, description: 'Payment created successfully.' })
    createPayment(@Body() createPaymentDto: CreatePaymentDto) {
        return this.paymentsService.createPayment(createPaymentDto);
    }

    @Post(':id/process')
    @ApiOperation({ summary: 'Process a payment' })
    @ApiResponse({ status: 200, description: 'Payment processed successfully.' })
    processPayment(@Param('id', ParseUUIDPipe) id: string) {
        return this.paymentsService.processPayment(id);
    }

    @Get()
    @ApiOperation({ summary: 'Get all payments' })
    @ApiResponse({ status: 200, description: 'Returns all payments.' })
    getAllPayments() {
        return this.paymentsService.getAllPayments();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get payment by ID' })
    @ApiResponse({ status: 200, description: 'Returns payment details.' })
    getPaymentById(@Param('id', ParseUUIDPipe) id: string) {
        return this.paymentsService.getPaymentById(id);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get all payments for a user' })
    @ApiResponse({ status: 200, description: 'Returns user payments.' })
    getPaymentsByUser(@Param('userId', ParseIntPipe) userId: number) {
        return this.paymentsService.getPaymentsByUser(userId);
    }

    @Get('order/:orderId')
    @ApiOperation({ summary: 'Get all payments for an order' })
    @ApiResponse({ status: 200, description: 'Returns order payments.' })
    getPaymentsByOrder(@Param('orderId', ParseUUIDPipe) orderId: string) {
        return this.paymentsService.getPaymentsByOrder(orderId);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update payment status' })
    @ApiResponse({ status: 200, description: 'Payment status updated successfully.' })
    updatePaymentStatus(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updatePaymentStatusDto: UpdatePaymentStatusDto,
    ) {
        return this.paymentsService.updatePaymentStatus(
            id,
            updatePaymentStatusDto.status,
            updatePaymentStatusDto.transactionId,
        );
    }

    @Post(':id/refund')
    @ApiOperation({ summary: 'Refund a payment' })
    @ApiResponse({ status: 200, description: 'Payment refunded successfully.' })
    refundPayment(@Param('id', ParseUUIDPipe) id: string) {
        return this.paymentsService.refundPayment(id);
    }
}
