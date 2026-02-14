from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI(title='Results & Analytics Service')

class ResultIn(BaseModel):
    student_id: str
    scores: List[float]

@app.post('/process-result')
async def process_result(payload: ResultIn):
    # Basic processing placeholder (mean, grade)
    import statistics
    avg = statistics.mean(payload.scores) if payload.scores else 0.0
    grade = 'A' if avg>=85 else 'B' if avg>=70 else 'C' if avg>=50 else 'D'
    return { 'student_id': payload.student_id, 'average': avg, 'grade': grade }
