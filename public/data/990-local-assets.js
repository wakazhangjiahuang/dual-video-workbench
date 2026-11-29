Object.assign(RecipeData.media, RecipeData.previewMedia);
const demoPosters = ['arc-01','arc-02','arc-03','bloom-01','bloom-02','bloom-03'];
for (const [index, poster] of demoPosters.entries()) {
 RecipeData.media['demo:type-0' + (index + 1) + '.jpg'] = RecipeData.media['motion:' + poster + '.jpg'];
}
RecipeData.standalone = true;
