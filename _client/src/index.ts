import rpc from "rage-rpc";
import "@/auth";
import { browser } from "@/browser";
import "@/interactable/handlers";
import "@/jobs";
import "@/player";
import "@/keys";


rpc.register("cef:ready", () => {
    browser.setReady();
});