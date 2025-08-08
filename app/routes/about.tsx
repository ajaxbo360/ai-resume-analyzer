import type { Route } from "./+types/home";
import About from "../about/about";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "New React Router App" },
        { name: "description", content: "About react router app" },
    ];
}

export default function Info() {
    return <About />;
}
