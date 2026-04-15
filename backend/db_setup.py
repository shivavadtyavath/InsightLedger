from sqlalchemy import create_engine, Column, Integer, String, Float, Date
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker
import datetime
import random

Base = declarative_base()

class Transaction(Base):
    __tablename__ = 'transactions'
    id = Column(Integer, primary_key=True)
    date = Column(Date)
    merchant = Column(String)
    category = Column(String)
    amount = Column(Float)

def setup_mock_db():
    engine = create_engine('sqlite:///insightledger.db')
    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    session = Session()

    # Seed mock corporate expenses data
    categories = ['Software', 'Cloud Infrastructure', 'Marketing', 'Travel', 'Meals']
    merchants = {
        'Software': ['Adobe', 'Figma', 'JetBrains', 'Slack', 'Notion'], 
        'Cloud Infrastructure': ['AWS', 'GCP', 'Azure', 'Vercel'], 
        'Marketing': ['Facebook Ads', 'Google Ads', 'LinkedIn Ads'],
        'Travel': ['Delta Airlines', 'Uber', 'Lyft', 'Marriott'],
        'Meals': ['UberEats', 'Starbucks', 'Sweetgreen']
    }
    
    if session.query(Transaction).count() == 0:
        for _ in range(300):
            cat = random.choice(categories)
            merch = random.choice(merchants[cat])
            amt = round(random.uniform(15.0, 2000.0), 2)
            # Random dates in the last 6 months
            d = datetime.date(2026, random.randint(1,4), random.randint(1,28))
            tx = Transaction(date=d, merchant=merch, category=cat, amount=amt)
            session.add(tx)
        session.commit()
    print("InsightLedger Local SQLite DB Seeded successfully!")

if __name__ == "__main__":
    setup_mock_db()
