import { rankTracker } from "./rankTrackerService.js";

export async function keywordTracking(tracking) {
    console.log("========== keywordTracking START ==========");
    console.log("Keyword:", tracking.keyword);

    try {
        console.log("Calling rankTracker...");

        const result = await rankTracker(tracking.keyword, tracking.domain);

        console.log("rankTracker returned:");
        console.log(result);

        if (!result.success) {
            console.log("Rank tracker failed");
            tracking.status = "failed";
            await tracking.save();
            return result;
        }

        console.log("Updating MongoDB...");

        tracking.status = "completed";
        tracking.currentPosition = result.data.position;
        tracking.currentPage = result.data.page;
        tracking.lastChecked = new Date();

         // Update best position only if improved
        if (
            tracking.bestPosition === null ||
            (result.data.position !== null &&
            result.data.position < tracking.bestPosition)) {
                tracking.bestPosition = result.data.position;
        }
        tracking.competitors = result.data.competitors;

        // Add a history entry
        tracking.rankHistory.push({
            date: new Date(),
            position: result.data.position,
            page: result.data.page,
            title: result.data.title || "",
            snippet: result.data.snippet || "",
        });

        await tracking.save();

        await tracking.save();

        console.log("MongoDB updated!");    

        return result;  

    } catch (err) {
        console.log("ERROR INSIDE keywordTracking");
        console.error(err);

        tracking.status = "failed";
        await tracking.save().catch(()=>{});

        return {
            success:false,
            error:err.message
        };
    }
}