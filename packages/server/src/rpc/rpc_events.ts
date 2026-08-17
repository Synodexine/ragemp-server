enum AuthEvents {
    START = "auth:start",
    LOGIN = "auth:login",
    REGISTER = "auth:register",
    LOGIN_SUCCESS = "auth:login_success",
}

enum JobEvents {
    BUS_START = "bus:selectRoute",
    BUS_FINISH = "bus:finish",
}

enum PlayerEvents {
    REQUIRE_USER_DATA = "user:requireData",
}

export { AuthEvents, JobEvents, PlayerEvents };
