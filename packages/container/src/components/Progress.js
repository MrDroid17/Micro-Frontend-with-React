import React from "react";
import { CircularProgress } from "@material-ui/core";

export const Progress = () => {
    return (
        <div
            role="status"
            aria-label="Loading"
            style={{
                display: "flex",
                justifyContent: "center",
                padding: "2rem"
            }}
        >
            <CircularProgress />
        </div>
    );
}