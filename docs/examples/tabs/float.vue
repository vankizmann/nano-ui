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
            <n-tabs v-model="form.value" v-bind="binds" float>
                <n-tabs-item name="tab1" label="First Tab" icon="fa fa-home">
                    <strong>First Tab Content</strong>
                    <p>This is the content for the first tab.</p>
                </n-tabs-item>
                <n-tabs-item name="tab2" label="Second Tab" icon="fa fa-user">
                    <strong>Second Tab Content</strong>
                    <p>This is the content for the second tab.</p>
                </n-tabs-item>
                <n-tabs-item name="tab3" label="Third Tab" icon="fa fa-cog">
                    <strong>Third Tab Content</strong>
                    <p>This is the content for the third tab.</p>
                </n-tabs-item>
            </n-tabs>
            <h3>Value</h3>
            <code>{{ form.value }}</code>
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
                size: 'md', type: 'primary',
            },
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

        types()
        {
            return Types;
        },

    },

};
</script>