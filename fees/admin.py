from django.contrib import admin
from .models import FeeStructure, StudentFeeAccount, FeePayment


@admin.register(FeeStructure)
class FeeStructureAdmin(admin.ModelAdmin):
    list_display = ('school', 'grade', 'fee_type', 'amount', 'due_date')
    list_filter = ('school', 'grade', 'fee_type')
    search_fields = ('fee_type',)


@admin.register(StudentFeeAccount)
class StudentFeeAccountAdmin(admin.ModelAdmin):
    list_display = ('student', 'created_at')
    search_fields = ('student__user__username', 'student__user__first_name', 'student__user__last_name')


@admin.register(FeePayment)
class FeePaymentAdmin(admin.ModelAdmin):
    list_display = ('account', 'fee', 'amount_paid', 'payment_date', 'payment_method', 'receipt_number')
    list_filter = ('payment_method', 'payment_date')
    search_fields = ('receipt_number',)

# Register your models here.
