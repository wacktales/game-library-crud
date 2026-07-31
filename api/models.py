from django.db import models

class Game(models.Model):
    title = models.CharField(max_length=100)
    developer = models.CharField(max_length=100)
    platform = models.CharField(max_length=50)
    genre = models.CharField(max_length=50)
    status = models.CharField(max_length=30)

    def __str__(self):
        return self.title