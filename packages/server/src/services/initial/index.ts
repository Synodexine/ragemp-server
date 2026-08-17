import { initializeJobs } from "./jobs";
import { initializeInteractables } from "./interactable";


export function initializeServerEntities() {
    initializeJobs();
    initializeInteractables();
}