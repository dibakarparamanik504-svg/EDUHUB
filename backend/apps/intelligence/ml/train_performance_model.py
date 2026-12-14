"""Train only on a real, authorized CSV dataset in a cloud development/job environment.
Required columns: study_hours, attendance_percentage, assignment_completion,
previous_score, target_score. Never train on fabricated or unconsented student data.
"""
import os
import json
import pandas as pd
import joblib
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor

FEATURES = ['study_hours', 'attendance_percentage', 'assignment_completion', 'previous_score']
TARGET = 'target_score'

def train(csv_path, output_path):
    frame = pd.read_csv(csv_path)
    required = FEATURES + [TARGET]
    missing = [column for column in required if column not in frame.columns]
    if missing:
        raise ValueError(f'Missing required columns: {missing}')
    frame = frame[required].dropna(subset=[TARGET])
    if len(frame) < 100:
        raise ValueError('At least 100 labeled rows are required for this baseline; more representative data is preferable.')
    for column in required:
        frame[column] = pd.to_numeric(frame[column], errors='coerce')
    frame = frame.dropna(subset=[TARGET])
    X, y = frame[FEATURES], frame[TARGET]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    preprocess = ColumnTransformer([('numeric', SimpleImputer(strategy='median'), FEATURES)])
    model = Pipeline([('preprocess', preprocess), ('regressor', RandomForestRegressor(n_estimators=300, min_samples_leaf=3, random_state=42, n_jobs=-1))])
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    metrics = {'rows': int(len(frame)), 'mae': float(mean_absolute_error(y_test, predictions)), 'rmse': float(mean_squared_error(y_test, predictions) ** 0.5), 'r2': float(r2_score(y_test, predictions)), 'model_version': 'performance-rf-v1', 'features': FEATURES}
    joblib.dump({'pipeline': model, 'metrics': metrics, 'version': 'performance-rf-v1'}, output_path)
    with open(output_path + '.metrics.json', 'w', encoding='utf-8') as file:
        json.dump(metrics, file, indent=2)
    return metrics

if __name__ == '__main__':
    source = os.environ.get('TRAINING_CSV')
    destination = os.environ.get('MODEL_OUTPUT_PATH', '/tmp/eduhub-performance-model.joblib')
    if not source:
        raise SystemExit('Set TRAINING_CSV to an authorized dataset path in a cloud job environment.')
    print(json.dumps(train(source, destination), indent=2))
