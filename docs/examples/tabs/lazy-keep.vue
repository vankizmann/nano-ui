<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Lazy">
                <n-switch v-model="lazy">Render only the active panel</n-switch>
            </n-form-item>
            <n-form-item label="Keep">
                <n-switch v-model="keep">Keep panels that were shown</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-tabs v-model="form.value" v-bind="binds">
                <n-tabs-item name="tab1" label="First Tab" :lazy="lazy" :keep="keep">
                    <p>Type something, switch to another tab and come back.</p>
                    <input type="text" style="padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px" placeholder="First Tab note" />
                </n-tabs-item>
                <n-tabs-item name="tab2" label="Second Tab" :lazy="lazy" :keep="keep">
                    <p>Type something, switch to another tab and come back.</p>
                    <input type="text" style="padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px" placeholder="Second Tab note" />
                </n-tabs-item>
                <n-tabs-item name="tab3" label="Third Tab" :lazy="lazy" :keep="keep">
                    <p>Type something, switch to another tab and come back.</p>
                    <input type="text" style="padding: 6px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px" placeholder="Third Tab note" />
                </n-tabs-item>
            </n-tabs>
            <h3>Value</h3>
            <code>{{ form.value }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md',
            },
            lazy: true,
            keep: false,
            form: {
                value: 'tab1',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

    },

};
</script>