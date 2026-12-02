<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Closable">
                <n-switch v-model="binds.closable">Close on backdrop or ESC</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row" :key="'modal-' + binds.closable">
                <n-button type="primary" @click="form.visible = true">Open modal</n-button>
                <n-modal v-model="form.visible" v-bind="binds" width="640px">
                    <template #header>
                        <h3>Modal title</h3>
                    </template>
                    <template #default>
                        <div style="padding: 16px 20px">
                            <p>This is the modal content. You can put any components or HTML here.</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod eros vitae dolor rhoncus, vel tincidunt nunc vulputate.</p>
                        </div>
                    </template>
                    <template #footer>
                        <div class="demo-row" style="justify-content: flex-end">
                            <n-button :glass="true" @click="form.visible = false">Cancel</n-button>
                            <n-button @click="form.visible = false">Confirm</n-button>
                        </div>
                    </template>
                </n-modal>
            </div>
            <h3>Value</h3>
            <code>{{ form.visible }}</code>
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
                size: 'md', closable: true,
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

    },

};
</script>