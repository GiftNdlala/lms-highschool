from django.db import models
from django.conf import settings


class DisciplineIncident(models.Model):
    MINOR = 'minor'
    MODERATE = 'moderate'
    MAJOR = 'major'

    SEVERITY_CHOICES = [
        (MINOR, 'Minor'),
        (MODERATE, 'Moderate'),
        (MAJOR, 'Major'),
    ]

    OPEN = 'open'
    RESOLVED = 'resolved'

    STATUS_CHOICES = [
        (OPEN, 'Open'),
        (RESOLVED, 'Resolved'),
    ]

    student = models.ForeignKey('accounts.Student', on_delete=models.CASCADE)
    incident_date = models.DateField()
    description = models.TextField()
    action_taken = models.TextField(blank=True)
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=OPEN)
    recorded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-incident_date', '-created_at']

    def __str__(self) -> str:
        return f"{self.student} - {self.severity} - {self.incident_date}"

# Create your models here.
