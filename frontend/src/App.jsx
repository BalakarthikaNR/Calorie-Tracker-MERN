
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [foods, setFoods] = useState([]);
  const [activities, setActivities] = useState([]);

  const [foodName, setFoodName] = useState("");
  const [foodCalories, setFoodCalories] = useState("");
  const [foodQuantity, setFoodQuantity] = useState("1 serving");

  const [activityName, setActivityName] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesBurned, setCaloriesBurned] = useState("");

  const fetchData = async () => {
    try {
      const foodResponse = await axios.get(`${API}/api/foods`);
      const activityResponse = await axios.get(`${API}/api/activities`);

      setFoods(foodResponse.data);
      setActivities(activityResponse.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addFood = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API}/api/foods`, {
        name: foodName,
        calories: Number(foodCalories),
        quantity: foodQuantity,
      });

      setFoodName("");
      setFoodCalories("");
      setFoodQuantity("1 serving");

      await fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Could not add food");
    }
  };

  const addActivity = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${API}/api/activities`, {
        name: activityName,
        duration: Number(duration),
        caloriesBurned: Number(caloriesBurned),
      });

      setActivityName("");
      setDuration("");
      setCaloriesBurned("");

      await fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Could not add activity");
    }
  };

  const deleteFood = async (id) => {
    try {
      await axios.delete(`${API}/api/foods/${id}`);
      await fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Could not delete food");
    }
  };

  const deleteActivity = async (id) => {
    try {
      await axios.delete(`${API}/api/activities/${id}`);
      await fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Could not delete activity");
    }
  };

  const totalConsumed = foods.reduce(
    (total, food) => total + food.calories,
    0
  );

  const totalBurned = activities.reduce(
    (total, activity) => total + activity.caloriesBurned,
    0
  );

  return (
    <div className="app">
      <header>
        <h1>Calorie Tracker</h1>
        <p>Track your food, activities and daily calories.</p>
      </header>

      <section className="summary">
        <div className="card">
          <h3>Calories Consumed</h3>
          <h2>{totalConsumed} kcal</h2>
        </div>

        <div className="card">
          <h3>Calories Burned</h3>
          <h2>{totalBurned} kcal</h2>
        </div>

        <div className="card">
          <h3>Net Calories</h3>
          <h2>{totalConsumed - totalBurned} kcal</h2>
        </div>
      </section>

      <main className="content">
        <section className="panel">
          <h2>Add Food</h2>

          <form onSubmit={addFood}>
            <input
              placeholder="Food name"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              required
            />

            <input
              type="number"
              min="0"
              placeholder="Calories"
              value={foodCalories}
              onChange={(e) => setFoodCalories(e.target.value)}
              required
            />

            <input
              placeholder="Quantity"
              value={foodQuantity}
              onChange={(e) => setFoodQuantity(e.target.value)}
            />

            <button type="submit">Add Food</button>
          </form>

          <h2>Food Entries</h2>

          {foods.length === 0 ? (
            <p className="empty-message">No food entries yet. Add your first meal!</p>
          ) : (
            foods.map((food) => (
              <div className="entry" key={food._id}>
                <span>
                  <strong>{food.name}</strong>
                  <br />
                  {food.quantity} · {food.calories} kcal
                </span>

                <button
                  className="delete"
                  onClick={() => deleteFood(food._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

        <section className="panel">
          <h2>Add Activity</h2>

          <form onSubmit={addActivity}>
            <input
              placeholder="Activity name"
              value={activityName}
              onChange={(e) => setActivityName(e.target.value)}
              required
            />

            <input
              type="number"
              min="1"
              placeholder="Duration (minutes)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />

            <input
              type="number"
              min="0"
              placeholder="Calories burned"
              value={caloriesBurned}
              onChange={(e) => setCaloriesBurned(e.target.value)}
              required
            />

            <button type="submit">Add Activity</button>
          </form>

          <h2>Activity Entries</h2>

          {activities.length === 0 ? (
            <p className="empty-message">No activities yet. Add your first workout!</p>
          ) : (
            activities.map((activity) => (
              <div className="entry" key={activity._id}>
                <span>
                  <strong>{activity.name}</strong>
                  <br />
                  {activity.duration} minutes · {activity.caloriesBurned} kcal
                </span>

                <button
                  className="delete"
                  onClick={() => deleteActivity(activity._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>
        <p>Calorie Tracker | Built with MongoDB, Express, React and Node.js</p>
      </footer>
    </div>
  );
}

export default App;
