import express from 'express';
import {and, eq} from 'drizzle-orm';
import {ENV} from './config/env.js';
import {db} from './config/db.js';
import {favoritesTable} from './DB/schema.js';
import job from './config/cron.js';

const app = express();
const PORT = ENV.PORT;

if(ENV.NODE_ENV === "production"){
    job.start();
}

app.use(express.json());

app.get('/api/health',(req,res)=>{
    res.status(200).json({success:true,message:"Server is healthy"});
})

app.post("/api/favorites/", async (req, res)=>{
    try{
       const {userId, recipeId, title, image, cookTime, servings} = req.body;
       if(!userId || !recipeId || !title){
        return res.status(400).json({ error: "Missing required fields"})
       }
      const newFavorites = await db.insert(favoritesTable).values({
        userId,
        recipeId,
        title,
        image,
        cookTime,
        servings   
       }).returning();
       res.status(201).json(newFavorites[0]);
   
    } catch (error) {
        console.log("Error occurred while adding favorite recipe:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.get("/api/favorites/:userId", async (req, res) => {
    try {
        const {userId} = req.params;
        const userFavorties= await db.select().from(favoritesTable).where(eq(favoritesTable.userId, userId));
        res.status(200).json(userFavorties);
    }
    catch(error){
        console.log("Error occurred while fetching favorite recipes:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});
app.delete("/api/favorites/:userId/:recipeId", async (req, res) => {
    try {
        const {userId, recipeId} = req.params;
        await db.delete(favoritesTable).where(
            and(eq(favoritesTable.userId, userId), eq(favoritesTable.recipeId, recipeId))
        )
        res.status(200).json({msg:"Favorite recipe deleted successfully"});
    }
    catch(error){
        console.log("Error occurred while deleting favorite recipe:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});