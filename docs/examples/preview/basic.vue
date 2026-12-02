<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Preview">
                <n-switch v-model="binds.preview">Enable lightbox</n-switch>
            </n-form-item>
            <n-form-item label="Show path">
                <n-switch v-model="binds.showPath">Show file name</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <h3>Image preview (contain)</h3>
            <div class="demo-row">
                <n-preview style="width: 400px; max-width: 100%; height: 300px;" v-bind="binds" :file="files.image" fit="contain" />
            </div>
            <h3>Video preview (cover)</h3>
            <div class="demo-row">
                <n-preview style="width: 400px; max-width: 100%; height: 300px;" v-bind="binds" :thumb="files.image" :file="files.video" fit="cover" />
            </div>
            <h3>Plain preview</h3>
            <div class="demo-row">
                <n-preview style="width: 400px; max-width: 100%; height: 300px;" v-bind="binds" :file="files.document" />
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { PreviewFiles } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                preview: true, showPath: true,
            },
        };
    },

    computed: {

        files()
        {
            return PreviewFiles;
        },

    },

};
</script>