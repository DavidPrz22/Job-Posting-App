from django.core.management.base import BaseCommand
from django.db import transaction
from decimal import Decimal
import random
from datetime import datetime, timedelta

# Import your models
from api.models import Company, JobOffer, CompanyReviews, Qualifications, QualificationsForJobOffer

class Command(BaseCommand):
    help = 'Generates mockup data for testing'
    
    def handle(self, *args, **kwargs):
        self.stdout.write('Creating mockup data...')
        
        # Clear existing data
        self.clear_data()
        
        # Create the data
        with transaction.atomic():
            self.create_companies()
            self.create_qualifications()
            self.create_job_offers()
            self.create_company_reviews()
            self.create_qualifications_for_job_offers()
        
        self.stdout.write(self.style.SUCCESS('Successfully created mockup data!'))
    
    def clear_data(self):
        """Clear all existing data"""
        QualificationsForJobOffer.objects.all().delete()
        CompanyReviews.objects.all().delete()
        JobOffer.objects.all().delete()
        Qualifications.objects.all().delete()
        Company.objects.all().delete()
        self.stdout.write('Cleared existing data')
    
    def create_companies(self):
        """Create mockup companies"""
        companies = [
            {'name': 'Google', 'symbol': 'GO'},
            {'name': 'Microsoft', 'symbol': 'MS'},
            {'name': 'Apple', 'symbol': 'AP'},
            {'name': 'Amazon', 'symbol': 'AM'},
            {'name': 'Facebook', 'symbol': 'FB'},
            {'name': 'Netflix', 'symbol': 'NF'},
            {'name': 'Tesla', 'symbol': 'TS'},
            {'name': 'IBM', 'symbol': 'IB'},
            {'name': 'Oracle', 'symbol': 'OR'},
            {'name': 'Intel', 'symbol': 'IN'},
        ]
        
        for company_data in companies:
            Company.objects.create(**company_data)
        
        self.stdout.write(f'Created {len(companies)} companies')
    
    def create_qualifications(self):
        """Create mockup qualifications"""
        qualifications = [
            'Python Programming',
            'JavaScript Programming',
            'Java Programming',
            'C++ Programming',
            'Django Framework',
            'React Framework',
            'Angular Framework',
            'SQL Database',
            'NoSQL Database',
            'Docker',
            'Kubernetes',
            'AWS',
            'Azure',
            'GCP',
            'Machine Learning',
            'DevOps',
            'Agile Development',
            'Project Management',
            'UI/UX Design',
            'Data Science',
        ]
        
        for qual in qualifications:
            Qualifications.objects.create(qualification=qual)
        
        self.stdout.write(f'Created {len(qualifications)} qualifications')
    
    def create_job_offers(self):
        """Create mockup job offers"""
        companies = list(Company.objects.all())
        
        job_titles = [
            'Software Engineer',
            'Data Scientist',
            'Product Manager',
            'UX Designer',
            'DevOps Engineer', 
            'Full Stack Developer',
            'Frontend Developer',
            'Backend Developer',
            'QA Engineer',
            'Technical Writer',
            'Technical Support',
            'Data Analyst',
            'Database Administrator',
            'Cloud Engineer',
            'System Administrator',
        ]
        
        locations = [
            'San Francisco, CA',
            'New York, NY',
            'Seattle, WA',
            'Boston, MA',
            'Austin, TX',
            'Chicago, IL',
            'Los Angeles, CA',
            'Denver, CO',
            'Portland, OR',
            'Miami, FL',
            'Remote',
        ]
        
        time_choices = ['full_time', 'part_time', 'contract']
        
        descriptions = [
            """We're looking for a talented professional to join our team. You'll work on cutting-edge projects and collaborate with a diverse group of experts.""",
            """Join our fast-paced environment and help us build the next generation of products that will impact millions of users worldwide.""",
            """Be part of our innovative team that is disrupting the industry with groundbreaking solutions and technologies.""",
            """We need someone who is passionate about solving complex problems and has experience delivering high-quality solutions.""",
            """This is a great opportunity to grow your career in a supportive environment that values creativity and independent thinking.""",
        ]
        
        job_offers = []
        now = datetime.now()
        
        for _ in range(50):
            company = random.choice(companies)
            job_title = random.choice(job_titles)
            time_availability = random.choice(time_choices)
            location = random.choice(locations)
            description = random.choice(descriptions)
            
            # Random salary between 50k and 200k
            salary = Decimal(random.randint(50000, 200000))
            
            # Random creation date within the last 60 days
            days_ago = random.randint(0, 60)
            created_at = now - timedelta(days=days_ago)
            
            job_offer = JobOffer.objects.create(
                post_title=job_title,
                time_availability=time_availability,
                yearly_salary=salary,
                location=location,
                description=description,
                company=company,
                created_at=created_at
            )
            job_offers.append(job_offer)
        
        self.stdout.write(f'Created {len(job_offers)} job offers')
    
    def create_company_reviews(self):
        """Create mockup company reviews"""
        companies = list(Company.objects.all())
        
        positive_reviews = [
            "Great company to work for. The work-life balance is amazing and the management really cares about employees.",
            "Fantastic benefits and competitive salary. The company culture is very inclusive and supportive.",
            "I've been here for 3 years and love it. Challenging work but very rewarding.",
            "The growth opportunities here are incredible. I've learned so much in a short time.",
            "The team is incredibly talented and it's a pleasure to work with such smart people every day.",
        ]
        
        negative_reviews = [
            "Management could be better. Sometimes communication is lacking and priorities change too often.",
            "The hours can be long during busy periods, but the compensation makes up for it.",
            "Great place to work but the promotion process could be more transparent.",
            "Lots of meetings sometimes make it hard to get actual work done.",
            "Benefits are good but salary could be more competitive for the industry.",
        ]
        
        reviews = []
        for company in companies:
            # Each company gets 3-7 reviews
            num_reviews = random.randint(3, 7)
            for _ in range(num_reviews):
                # 70% chance of positive review, 30% chance of negative
                if random.random() < 0.7:
                    review_text = random.choice(positive_reviews)
                else:
                    review_text = random.choice(negative_reviews)
                
                review = CompanyReviews.objects.create(
                    company=company,
                    review=review_text
                )
                reviews.append(review)
        
        self.stdout.write(f'Created {len(reviews)} company reviews')
    
    def create_qualifications_for_job_offers(self):
        """Create mockup qualifications for job offers"""
        job_offers = list(JobOffer.objects.all())
        all_qualifications = list(Qualifications.objects.all())
        
        connections = []
        
        for job_offer in job_offers:
            # Each job offer requires 3-6 qualifications
            num_required = random.randint(3, 6)
            
            # Randomly select qualifications
            selected_qualifications = random.sample(all_qualifications, num_required)
            
            # Create required qualifications
            for qualification in selected_qualifications:
                # 70% chance it's required, 30% chance it's optional
                optional = random.random() < 0.3
                
                qualification_link = QualificationsForJobOffer.objects.create(
                    job_offer=job_offer,
                    qualification=qualification,
                    optional=optional
                )
                connections.append(qualification_link)
        
        self.stdout.write(f'Created {len(connections)} qualification connections')


# EXAMPLE USAGE:
# python manage.py shell
# >>> from your_app.management.commands.generate_mockup_data import Command
# >>> command = Command()
# >>> command.handle()

# OR create a file named generate_mockup_data.py in your_app/management/commands/
# and run:
# python manage.py generate_mockup_data