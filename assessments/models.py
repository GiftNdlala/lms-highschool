from django.db import models
from django.conf import settings
from schools.models import Subject, Term


class Assessment(models.Model):
    HOMEWORK = 'homework'
    CLASS_TEST = 'class_test'
    PROJECT = 'project'
    EXAM = 'exam'
    QUIZ = 'quiz'

    CATEGORY_CHOICES = [
        (HOMEWORK, 'Homework'),
        (CLASS_TEST, 'Class Test'),
        (PROJECT, 'Project'),
        (EXAM, 'Exam'),
        (QUIZ, 'Quiz'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    term = models.ForeignKey(Term, on_delete=models.CASCADE)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    total_marks = models.DecimalField(max_digits=6, decimal_places=2)
    due_date = models.DateTimeField(null=True, blank=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.title} ({self.subject})"


class ReportCard(models.Model):
    student = models.ForeignKey('accounts.Student', on_delete=models.CASCADE)
    term = models.ForeignKey(Term, on_delete=models.CASCADE)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE)
    class_work = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    homework = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    tests = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    final_grade = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    teacher_comments = models.TextField(blank=True)
    generated_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['student', 'term', 'subject']

    def __str__(self) -> str:
        return f"Report: {self.student} - {self.subject} - {self.term}"

# Create your models here.
