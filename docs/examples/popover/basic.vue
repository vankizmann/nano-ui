<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Trigger">
                <n-select v-model="binds.trigger" :options="triggers" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row" :key="'basic-' + binds.trigger">
                <n-button type="primary">Open popover</n-button>
                <n-popover ref="popover" v-model="form.visible" v-bind="binds">
                    <template #header>
                        Popover title
                    </template>
                    <template #default>
                        This is a basic popover content with some text.
                    </template>
                    <template #footer>
                        <n-button size="sm" type="primary" @click="$refs.popover.close()">Close</n-button>
                    </template>
                </n-popover>
            </div>
            <h3>Value</h3>
            <code>{{ form.visible }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Triggers } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', trigger: 'click',
            },
            form: {
                visible: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        triggers()
        {
            return Triggers;
        },

    },

};
</script>