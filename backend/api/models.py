from django.db import models

class Company(models.Model):
    name = models.CharField(max_length=250)
    symbol = models.CharField(max_length=2, unique=True)

    def __str__(self):
        return self.name

class JobOffer(models.Model):
    TIME_CHOICES = [
        ('full_time', 'Full Time'),
        ('part_time', 'Part Time'),
        ('contract', 'Contract'),
    ]

    post_title = models.CharField(max_length=250)
    time_availability = models.CharField(max_length=10, choices=TIME_CHOICES)
    yearly_salary = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    location = models.CharField(max_length=250)
    description = models.TextField(max_length=700, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name="job_offers")

    def __str__(self):
        return f"{self.post_title} at {self.company.name}"

class CompanyReviews(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='reviews')
    review = models.TextField()

    def __str__(self):
        return f"Review for {self.company.name}"

class Qualifications(models.Model):
    qualification = models.CharField(max_length=100)

    def __str__(self):
        return self.qualification

class QualificationsForJobOffer(models.Model):
    job_offer = models.ForeignKey(JobOffer, on_delete=models.CASCADE, related_name='qualifications')
    qualification = models.ForeignKey(Qualifications, on_delete=models.CASCADE)
    optional = models.BooleanField(default=False)

    class Meta:
        unique_together = ('job_offer', 'qualification')

    def __str__(self):
        optional_text = "Optional" if self.optional else "Required"
        return f"{self.qualification} - {optional_text} for {self.job_offer.post_title}"

