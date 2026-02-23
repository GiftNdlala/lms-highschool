from django.contrib import admin
from .models import DisciplineIncident


@admin.register(DisciplineIncident)
class DisciplineIncidentAdmin(admin.ModelAdmin):
    list_display = ('student', 'incident_date', 'severity', 'status', 'recorded_by')
    list_filter = ('severity', 'status', 'incident_date')
    search_fields = ('student__user__username', 'student__user__first_name', 'student__user__last_name')

# Register your models here.
