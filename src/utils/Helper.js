import { router } from "expo-router";

 

export const resetAndNavigate = (newPath) => {
    if(router.canGoBack()) {
        router.dismissAll();
    }
    // console.log("Navigating to: ", newPath);
    router.replace(newPath);
}