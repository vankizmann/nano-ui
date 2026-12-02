<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button-group>
                    <n-button type="primary" @click="binds.visible = true">Show Loader</n-button>
                    <n-button type="default" @click="binds.visible = false">Hide Loader</n-button>
                </n-button-group>
            </div>
            <div class="demo-row">
                <n-loader v-bind="binds" class="demo-box demo-grow" style="padding: 24px">
                    <p>This content is wrapped by the loader. While the loader is active, a loading indicator covers it.</p>
                </n-loader>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary', visible: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        types()
        {
            return Types;
        },

    },

};
</script>