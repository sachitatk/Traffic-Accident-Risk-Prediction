import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import pickle

data = {
    "weather": [0,0,0,1,1,1,2,2,2],
    "traffic": [1,2,3,1,2,3,1,2,3],
    "visibility": [10,8,6,7,5,3,5,3,1],
    "risk": [10,20,30,40,60,70,60,80,95]
}

df = pd.DataFrame(data)

X = df[["weather","traffic","visibility"]]
y = df["risk"]

model = RandomForestRegressor()
model.fit(X,y)

pickle.dump(model, open("model.pkl","wb"))

print("Model ready 🚀")