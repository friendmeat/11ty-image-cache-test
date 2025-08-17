import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function(eleventyConfig) {
	eleventyConfig.addPlugin(eleventyImageTransformPlugin,
		{
			urlPath: "/assets/img",
			outputDir: "./_site/assets/img",
		});
}
