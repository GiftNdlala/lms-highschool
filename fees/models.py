from django.db import models
from schools.models import School, Grade


class FeeStructure(models.Model):
    school = models.ForeignKey(School, on_delete=models.CASCADE)
    grade = models.ForeignKey(Grade, on_delete=models.CASCADE)
    fee_type = models.CharField(max_length=50)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    due_date = models.DateField()

    class Meta:
        unique_together = ['school', 'grade', 'fee_type']

    def __str__(self) -> str:
        return f"{self.school} - {self.grade} - {self.fee_type}"


class StudentFeeAccount(models.Model):
    student = models.ForeignKey('accounts.Student', on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"Account: {self.student}"


class FeePayment(models.Model):
    account = models.ForeignKey(StudentFeeAccount, on_delete=models.CASCADE, related_name='payments')
    fee = models.ForeignKey(FeeStructure, on_delete=models.CASCADE)
    amount_paid = models.DecimalField(max_digits=10, decimal_places=2)
    payment_date = models.DateTimeField(auto_now_add=True)
    payment_method = models.CharField(max_length=50)
    receipt_number = models.CharField(max_length=50, unique=True)

    def __str__(self) -> str:
        return f"{self.account} - {self.amount_paid} on {self.payment_date}"

# Create your models here.
